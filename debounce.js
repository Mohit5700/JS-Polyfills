const debounce = (cb, delay) => {
  let timer;
  return function (...args) {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      cb(...args);
    }, delay);
  };
};

const fetchSuggestions = (value) => {
  console.log("API CALL:", value);
};

const debouncedSearch = debounce(fetchSuggestions, 1000);

debouncedSearch("r");
debouncedSearch("re");
debouncedSearch("reac");
debouncedSearch("react");
