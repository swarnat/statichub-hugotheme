import header from './header';
import slider from './slider';
import lightbox from './lightbox';
import tabs from './tabs';
import strip from './gallery/strip';
import planned from './gallery/planned';

document.documentElement.classList.add('js');
header();
document.querySelectorAll('.slider').forEach(slider);
document.querySelectorAll('.tabs').forEach(tabs);
document.querySelectorAll('[data-strip]').forEach(strip);
document.querySelectorAll('[data-plan]').forEach(planned);
lightbox();
