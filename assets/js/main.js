import header from './header';
import slider from './slider';
import lightbox from './lightbox';
import tabs from './tabs';

document.documentElement.classList.add('js');
header();
document.querySelectorAll('.slider').forEach(slider);
document.querySelectorAll('.tabs').forEach(tabs);
lightbox();
