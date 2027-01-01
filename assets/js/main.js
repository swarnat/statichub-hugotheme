// Läuft auf jeder Seite. Bausteine bringen ihr eigenes Skript mit, siehe layouts/partials/assets.html.
import header from './header';
import lightbox from './lightbox';
import open from './open';
import notices from './notices';

document.documentElement.classList.add('js');
header();
notices();
lightbox();
open();
