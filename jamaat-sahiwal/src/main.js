import AOS from 'aos';
import 'aos/dist/aos.css';


AOS.init({
  duration: 1000, 
  two: true, 
});
window.onscroll = () => {
  const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = (winScroll / height) * 100;
  const bar = document.getElementById("scroll-progress");
  if (bar) bar.style.width = scrolled + "%";
};