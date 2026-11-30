// Home page chat demo.
//
// Types the advisor's message, shows a short "thinking" pause, then reveals
// the reply. It plays once. The untyped rest of the message and the hidden
// reply both keep their space, so the window never changes size.
//
// Without JavaScript, or for anyone who prefers reduced motion, the finished
// exchange simply shows. Loaded at the end of <body> so it runs before the
// first paint and the finished reply never flashes.
(function () {
    var TYPE_DELAY_MS = 26;
    var START_DELAY_MS = 500;
    var THINK_MS = 1100;

    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var demo = document.querySelector('.chat-demo');
    if (!demo || reduce) return;

    var typed = demo.querySelector('.chat-typed');
    var text = typed ? typed.getAttribute('data-text') : '';
    if (!typed || !text) return;

    // Invisible copy of the untyped text, so the bubble is full size from the start
    var rest = document.createElement('span');
    rest.className = 'chat-typed-rest';
    typed.after(rest);

    function render(count) {
        typed.textContent = text.slice(0, count);
        rest.textContent = text.slice(count);
    }

    demo.classList.add('is-animated', 'is-typing');
    render(0);

    function showReply() {
        demo.classList.remove('is-thinking');
        demo.classList.add('is-replied');
    }

    var i = 0;
    function tick() {
        i += 1;
        render(i);
        if (i < text.length) {
            setTimeout(tick, TYPE_DELAY_MS);
            return;
        }
        demo.classList.remove('is-typing');
        demo.classList.add('is-thinking');
        setTimeout(showReply, THINK_MS);
    }

    setTimeout(tick, START_DELAY_MS);
})();
