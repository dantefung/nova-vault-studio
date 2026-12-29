/**
 * 顶部 6 大支柱 Mega-Menu 控制器
 *
 * - Hover-intent 防误触（75ms 打开 / 180ms 关闭），相邻分组直切无延迟。
 * - 自动视口边缘避让（1060px / 1180px / 1440px 下绝不溢出右边界）。
 * - 完整键盘支持：chevron 点击、ArrowDown 展开并聚焦首项、方向键移动、Esc / 外点击 / 切页收起。
 */

let openTimer: ReturnType<typeof setTimeout> | undefined
let closeTimer: ReturnType<typeof setTimeout> | undefined
let activeGroup: HTMLElement | null = null

function clearNavTimers() {
  if (openTimer) {
    clearTimeout(openTimer)
    openTimer = undefined
  }
  if (closeTimer) {
    clearTimeout(closeTimer)
    closeTimer = undefined
  }
}

function setGroupExpanded(group: HTMLElement, expanded: boolean) {
  group.classList.toggle('is-open', expanded)
  const btn = group.querySelector<HTMLButtonElement>('[data-nav-chevron]')
  if (btn) btn.setAttribute('aria-expanded', String(expanded))
}

function clampPanel(group: HTMLElement) {
  const panel = group.querySelector<HTMLElement>('.vp-mega-panel')
  if (!panel) return
  panel.style.left = ''
  const groupRect = group.getBoundingClientRect()
  const panelRect = panel.getBoundingClientRect()
  const pad = 16
  if (panelRect.right > window.innerWidth - pad) {
    const shift = Math.max(
      pad - groupRect.left,
      window.innerWidth - pad - panelRect.width - groupRect.left
    )
    panel.style.left = `${Math.round(shift)}px`
  } else if (panelRect.left < pad) {
    panel.style.left = `${Math.round(pad - groupRect.left)}px`
  }
}

function openGroup(group: HTMLElement) {
  clearNavTimers()
  if (activeGroup && activeGroup !== group) {
    setGroupExpanded(activeGroup, false)
  }
  activeGroup = group
  setGroupExpanded(group, true)
  requestAnimationFrame(() => {
    if (group.classList.contains('is-open')) clampPanel(group)
  })
}

function closeAllGroups() {
  clearNavTimers()
  document.querySelectorAll<HTMLElement>('.vp-nav-group.is-open').forEach((g) => {
    setGroupExpanded(g, false)
  })
  activeGroup = null
}

function bindGroups() {
  document.querySelectorAll<HTMLElement>('.vp-nav-group').forEach((group) => {
    if (group.dataset.navGroupBound === '1') return
    group.dataset.navGroupBound = '1'

    group.addEventListener('pointerenter', () => {
      if (window.matchMedia('(hover: none)').matches) return
      if (closeTimer) {
        clearTimeout(closeTimer)
        closeTimer = undefined
      }
      if (activeGroup && activeGroup !== group) {
        openGroup(group)
        return
      }
      openTimer = setTimeout(() => openGroup(group), 75)
    })

    group.addEventListener('pointerleave', () => {
      if (window.matchMedia('(hover: none)').matches) return
      if (openTimer) {
        clearTimeout(openTimer)
        openTimer = undefined
      }
      closeTimer = setTimeout(() => {
        if (activeGroup === group) closeAllGroups()
      }, 180)
    })
  })
}

const w = window as any
if (!w.__vpNavMenuBound) {
  w.__vpNavMenuBound = true

  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement | null
    if (!target) return

    const chevron = target.closest<HTMLButtonElement>('[data-nav-chevron]')
    if (chevron) {
      e.preventDefault()
      const group = chevron.closest<HTMLElement>('.vp-nav-group')
      if (!group) return
      if (group.classList.contains('is-open')) closeAllGroups()
      else openGroup(group)
      return
    }

    if (target.closest('.vp-mega-panel a')) {
      closeAllGroups()
      return
    }

    if (activeGroup && !activeGroup.contains(target)) {
      closeAllGroups()
    }
  })

  document.addEventListener('keydown', (e) => {
    const target = e.target as HTMLElement | null
    if (e.key === 'Escape' && activeGroup) {
      const btn = activeGroup.querySelector<HTMLButtonElement>('[data-nav-chevron]')
      closeAllGroups()
      btn?.focus()
      return
    }

    const triggerGroup = target?.closest<HTMLElement>('.vp-nav-group')
    if (!triggerGroup) return

    if (e.key === 'ArrowDown') {
      const inPanel = target?.closest('.vp-mega-panel')
      const items = Array.from(triggerGroup.querySelectorAll<HTMLAnchorElement>('.vp-mega-panel a'))
      if (!items.length) return
      e.preventDefault()
      if (!triggerGroup.classList.contains('is-open')) {
        openGroup(triggerGroup)
        items[0].focus()
      } else if (inPanel) {
        const cur = items.indexOf(target as HTMLAnchorElement)
        items[(cur + 1) % items.length].focus()
      } else {
        items[0].focus()
      }
    } else if (e.key === 'ArrowUp' && target?.closest('.vp-mega-panel')) {
      const items = Array.from(triggerGroup.querySelectorAll<HTMLAnchorElement>('.vp-mega-panel a'))
      if (!items.length) return
      e.preventDefault()
      const cur = items.indexOf(target as HTMLAnchorElement)
      items[(cur - 1 + items.length) % items.length].focus()
    }
  })

  window.addEventListener('resize', () => {
    if (activeGroup) clampPanel(activeGroup)
  })

  document.addEventListener('astro:before-swap', closeAllGroups)
  document.addEventListener('astro:page-load', bindGroups)
}

bindGroups()
