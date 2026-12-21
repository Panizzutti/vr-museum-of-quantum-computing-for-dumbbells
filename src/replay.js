// The same measurements feed the text, dots and trace. Playback never draws another sample.
export function replayHTML(shots) {
  return `<div class="replay">
    <div class="meter"><div class="trials" aria-hidden="true">${shots.map((n) => '<i class="n' + n + '"></i>').join('')}</div>
    <div class="plot">
      <div>Share of ones <strong></strong></div>
      <svg viewBox="0 0 204 84" preserveAspectRatio="none" aria-label="Running percentage of ones. The dashed line marks 50%." role="img">
        <path d="M2 42H202" stroke="#90a6c1" stroke-dasharray="4 4"/>
        <polyline fill="none" stroke="#ff9764" stroke-width="2" stroke-linejoin="round"/>
        <circle r="3" fill="#ffc795"/>
      </svg><small>50%</small>
    </div></div>
    <div class="transport"><button type="button"></button><input type="range" min="1" max="${shots.length}" value="${shots.length}" aria-label="Measurements shown"/><output></output></div>
  </div>`
}
export function attachReplays(panel) {
  for (const box of panel.querySelectorAll('.replay')) {
    const dots = [...box.querySelectorAll('i')]
    let ones = 0
    const points = dots.map((dot, i) => {
      ones += Number(dot.classList.contains('n1'))
      const fraction = ones / (i + 1)
      return {
        x: 2 + (200 * i) / (dots.length - 1),
        y: 82 - 80 * fraction,
        ones,
        percent: +(100 * fraction).toFixed(1),
      }
    })
    const slider = box.querySelector('input'),
      play = box.querySelector('button')
    let playing = false,
      frame,
      last
    function draw(count) {
      const p = points[count - 1]
      dots.forEach((dot, i) => {
        dot.classList.toggle('future', i >= count)
        dot.classList.toggle('current', i === count - 1 && count < points.length)
      })
      box.querySelector('strong').textContent = p.percent + '%'
      box.querySelector('output').textContent = count + ' / ' + points.length
      box.querySelector('polyline').setAttribute(
        'points',
        points
          .slice(0, count)
          .map((q) => q.x + ',' + q.y)
          .join(' '),
      )
      const end = box.querySelector('circle')
      end.setAttribute('cx', p.x)
      end.setAttribute('cy', p.y)
      slider.value = count
      slider.setAttribute('aria-valuetext', p.ones + ' ones in ' + count + ' trials, ' + p.percent + '%')
      if (count === points.length) playing = false
      play.textContent = playing ? 'Ⅱ  Pause' : count === points.length ? '▶  Replay' : '▶  Play'
    }
    function tick(now) {
      if (!playing || !box.isConnected) return
      if (now - last >= 90) {
        last = now
        draw(+slider.value + 1)
      }
      if (playing) frame = requestAnimationFrame(tick)
    }
    play.onclick = () => {
      cancelAnimationFrame(frame)
      playing = !playing
      draw(+slider.value === points.length ? 1 : +slider.value)
      last = performance.now()
      if (playing) frame = requestAnimationFrame(tick)
    }
    slider.oninput = () => {
      playing = false
      cancelAnimationFrame(frame)
      draw(+slider.value)
    }
    draw(points.length)
  }
}
