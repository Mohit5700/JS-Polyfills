const throttle = (cb, delay) => {
  let last = 0;
  return function (...args) {
    const now = new Date().getTime();
    if (now - last < delay) return;
    last = now;
    return cb(...args);
  };
};

const handleScroll = () => {
  console.log("Scroll event fired");
};

const throttledScroll = throttle(handleScroll, 1000);
//window.addEventListener("scroll", throttledScroll);

const obj = {
  name: "Mohit",
  location: "Delhi",
  display: function () {
    console.log("Hello world");
  },
};

const additional = Object.create(obj);
additional.display();
