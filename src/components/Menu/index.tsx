// Types
import type { RootState } from 'store'

// Style
import style from './index.module.css'

// Utils
import cn from 'classnames'

// Components
import MenuTrigger from '../MenuTrigger'

// Hooks
import { useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'

function Menu() {
  const location = useLocation()
  const [visible, setVisible] = useState(false)
  const app = useSelector((state: RootState) => state.app)

  useEffect(() => {
    setTimeout(() => {
      setVisible(true)
    }, 500)
  }, [])

  const isHome = location.pathname === '/'

  const classes = cn({
    [style.hidden]: !visible || !isHome
  })

  const separatorClasses = cn(style.separator, {
    [style.hidden]: !app.ready && isHome
  })

  return (
    <div className={classes}>
      {/*
        Replace the original version and date labels with customised
        contact information.  The first line now displays a pseudo‑email
        identifier which doubles as a signature (sudo@shaheer).  The
        second line contains a WhatsApp contact link that opens in a
        new tab when clicked.  Wrapping the anchor in the span
        preserves existing animations and layout.  The additional
        rel="noopener noreferrer" attribute improves security when
        opening external links.
      */}
      <p className={style.desc}>
        <span className={style.line}>sudo@shaheer</span>
      </p>
      <p className={style.desc}>
        <span className={style.line}>
          <a href="https://wa.me/+923027839564" target="_blank" rel="noopener noreferrer">
            Contact on WhatsApp
          </a>
        </span>
      </p>
      <hr className={separatorClasses} />
      <MenuTrigger />
    </div>
  )
}

export default Menu
