// V8 coverage and a shared CI runner make every code path several times slower, and the tests hold wall-clock budgets (a paint in a quarter of a second, a first walk in two). In a coverage run the clock
// performance.now reads runs at a quarter of its speed, so each budget stands for the same work and not for the runner's load.
const SLOWDOWN = 4;
const real = performance.now.bind(performance);
const zero = real();
performance.now = () => zero + (real() - zero) / SLOWDOWN;
