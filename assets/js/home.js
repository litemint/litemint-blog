(() => {
    const SHOWN = 3;
    const POLL_MS = 20000;
    const LAG_MS = 30000;
    const GAP_MS = 900;
    const DAY_MS = 24 * 60 * 60 * 1000;
    const STALE_MS = 2 * 60000;

    const RANKS = ['Recruit', 'Adept I', 'Adept II', 'Adept III', 'Soldier I', 'Soldier II', 'Soldier III', 'Veteran I', 'Veteran II',
        'Veteran III', 'Elite I', 'Elite II', 'Elite III', 'Champion I', 'Champion II', 'Champion III', 'Commander I', 'Commander II',
        'Commander III', 'Warlord', 'High Warlord', 'Master', 'Grandmaster', 'Hero', 'Legend'];
    const STARS_PER_RANK = 5;
    const PLAY = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" fill="currentColor"/></svg>';

    const getJson = async (url) => {
        const res = await fetch(url);
        if (!res.ok) {
            throw new Error(`${res.status} ${url}`);
        }
        return res.json();
    };

    const el = (tag, className, ...children) => {
        const node = document.createElement(tag);
        node.className = className;
        node.append(...children);
        return node;
    };

    const link = (className, href, ...children) => {
        const node = el('a', className, ...children);
        node.href = href;
        node.target = '_blank';
        node.rel = 'noopener';
        return node;
    };

    // Views

    const compact = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 });
    getJson('https://connect.litemint.com/api/content')
        .then((data) => [...data.videos, ...data.latest].forEach(({ id, views }) => {
            document.querySelector(`.lb-video[data-id="${id}"]`)?.append(el('span', 'lb-views', compact.format(views),
                el('small', '', document.getElementById('lb-youtube').content.cloneNode(true), 'views')));
        }))
        .catch(() => {});

    // Discord

    const counts = document.getElementById('lb-counts');
    const whole = (n) => n.toLocaleString('en-US');
    getJson('https://discord.com/api/v10/invites/7trDXU8esf?with_counts=true')
        .then((data) => {
            counts.replaceChildren(el('span', '', whole(data.approximate_presence_count)), ' online · ',
                el('span', '', whole(data.approximate_member_count)), ' members');
        })
        .catch(() => { counts.hidden = true; });

    // Matches

    const list = document.getElementById('lb-matches');
    const seen = new Set();
    let queue = [];
    let loaded = false;
    let last = 0;
    let lastIn = 0;
    let pollTimer;
    let nextTimer;

    const endedAt = (battle) => battle.expire - DAY_MS;

    const ago = (time) => {
        const seconds = (Date.now() - time) / 1000;
        if (seconds < 60) {
            return 'just now';
        }
        const minutes = Math.round(seconds / 60);
        return minutes < 60 ? `${minutes}m ago` : `${Math.round(minutes / 60)}h ago`;
    };

    const fighter = ({ id, name, winner, stars }, right) => {
        const tag = el('span', 'lb-id', id);
        if (winner) {
            tag[right ? 'prepend' : 'append'](el('span', 'lb-win', 'WIN'));
        }
        const node = link(`lb-cell lb-fighter${right ? ' lb-right' : ''}`, 'https://armory.cyberbrawl.io',
            el('span', 'lb-text', el('span', 'lb-name', name || '\u00a0'), tag));
        if (stars != null) {
            const i = Math.min(RANKS.length - 1, Math.floor(stars / STARS_PER_RANK));
            const rank = el('i', 'lb-rank');
            rank.title = RANKS[i];
            rank.style.backgroundPosition = `${(i % 5) * 20}% ${Math.floor(i / 5) * 20}%`;
            node.prepend(rank);
        }
        return node;
    };

    const row = (battle, isNew) => {
        const [a, b] = battle.players;
        const time = el('time', '', ago(endedAt(battle)));
        time.dataset.ended = endedAt(battle);
        const replay = link('lb-replay', `https://cyberbrawl.io/?replay=${battle.id}`);
        replay.innerHTML = PLAY;
        replay.title = 'Watch replay';
        replay.setAttribute('aria-label', `Watch ${a.name} vs ${b.name}`);
        return el('li', isNew ? 'lb-new' : '',
            el('div', 'lb-row', fighter(a, false), el('span', 'lb-cell lb-vs', el('span', '', 'vs'), time), fighter(b, true), replay));
    };

    const quiet = () => el('li', 'lb-empty', 'The arena is quiet.');

    const add = (battle) => {
        list.querySelector('.lb-empty')?.remove();
        if (list.children.length >= SHOWN) {
            list.style.height = `${list.offsetHeight}px`;
            setTimeout(() => {
                list.style.height = '';
                while (list.children.length > SHOWN) {
                    list.lastElementChild.remove();
                }
            }, 650);
        }
        const node = row(battle, true);
        list.prepend(node);
        setTimeout(() => node.classList.remove('lb-new'), 2700);
    };

    const next = () => {
        clearTimeout(nextTimer);
        if (!queue.length) {
            return;
        }
        const due = Math.max(endedAt(queue[0]) + LAG_MS, lastIn + GAP_MS + Math.random() * GAP_MS);
        nextTimer = setTimeout(() => {
            lastIn = Date.now();
            add(queue.shift());
            next();
        }, Math.max(0, due - Date.now()));
    };

    const poll = async () => {
        clearTimeout(pollTimer);
        pollTimer = setTimeout(poll, POLL_MS + Math.random() * 5000);
        let battles;
        try {
            ({ result: battles = [] } = await getJson('https://connect.cyberbrawl.io/battles/replay'));
        } catch {
            if (!loaded) {
                list.replaceChildren(quiet());
            }
            return;
        }
        const now = Date.now();
        const fresh = battles.filter((b) => !seen.has(b.id)).sort((a, b) => endedAt(a) - endedAt(b));
        fresh.forEach((b) => seen.add(b.id));
        if (!loaded) {
            const due = fresh.filter((b) => endedAt(b) + LAG_MS <= now).slice(-SHOWN).reverse();
            list.replaceChildren(...(due.length ? due.map((b) => row(b, false)) : [quiet()]));
            queue = fresh.filter((b) => endedAt(b) + LAG_MS > now);
            loaded = true;
        } else if (now - last > STALE_MS) {
            const due = fresh.filter((b) => endedAt(b) + LAG_MS <= now).slice(-SHOWN).reverse();
            list.prepend(...due.map((b) => row(b, false)));
            while (list.children.length > SHOWN) {
                list.lastElementChild.remove();
            }
            queue = fresh.filter((b) => endedAt(b) + LAG_MS > now);
        } else {
            queue = [...queue, ...fresh].slice(-SHOWN);
        }
        last = now;
        next();
    };

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            clearTimeout(pollTimer);
            clearTimeout(nextTimer);
        } else {
            poll();
        }
    });
    setInterval(() => list.querySelectorAll('time').forEach((node) => { node.textContent = ago(Number(node.dataset.ended)); }), 5000);
    poll();
})();
