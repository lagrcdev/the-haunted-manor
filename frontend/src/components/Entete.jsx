import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

function Entete({ utilisateur, onDeconnexion }) {
  const { key } = useLocation()
  const [cleOuverture, setCleOuverture] = useState(null)
  const menuOuvert = cleOuverture === key

  return (
    <header>
      <Link to="/">
        <img src="/images/logo.png" alt="The Haunted Manor, retour à l'accueil" width="120" />
      </Link>

      <button
        type="button"
        className="bouton-menu"
        aria-label="Menu"
        aria-expanded={menuOuvert}
        aria-controls="menu-principal"
        onClick={() => setCleOuverture(menuOuvert ? null : key)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav id="menu-principal" className={menuOuvert ? 'ouvert' : ''} onClick={() => setCleOuverture(null)}>
        <NavLink to="/">Accueil</NavLink>
        <NavLink to="/chambres">Chambres</NavLink>
        {utilisateur && <NavLink to="/mes-reservations">Mes réservations</NavLink>}
        <NavLink to="/livre-d-or">Livre d'or</NavLink>

        {utilisateur ? (
          <>
            {utilisateur.role === 'admin' && (
              <>
                <NavLink to="/admin" end>Gestion des réservations</NavLink>
                <NavLink to="/admin/chambres">Gestion des chambres</NavLink>
              </>
            )}
            <button type="button" onClick={onDeconnexion}>Déconnexion</button>
          </>
        ) : (
          <>
            <NavLink to="/inscription">Inscription</NavLink>
            <NavLink to="/connexion">Connexion</NavLink>
          </>
        )}
      </nav>
    </header>
  )
}

export default Entete
