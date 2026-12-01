function subscribeTheChannel(channelName) {
  return new Promise((resolve, reject) => {
    setTimeout(() => reject(`Subscribe to ${channelName}`), 2000);
  });
}
function likeTheVideo(video) {
  return new Promise((resolve, reject) => {
    setTimeout(() => reject(`Like the video ${video}`), 1000);
  });
}
function shareTheVideo(video) {
  return new Promise((resolve, reject) => {
    setTimeout(() => reject(`Share the video ${video}`), 3000);
  });
}

Promise.myAny = function (promises = []) {
  return new Promise((resolve, reject) => {
    if (promises.length === 0) {
      reject(new AggregateError([], "All promises were rejected"));
      return;
    }

    const errors = [];
    let rejectedCount = 0;

    promises.forEach((promise, index) => {
      Promise.resolve(promise)
        .then((data) => resolve(data))
        .catch((err) => {
          rejectedCount++;
          errors[index] = err;
          if (rejectedCount === promises.length) {
            reject(new AggregateError(errors, "All promises were rejected"));
          }
        });
    });
  });
};

Promise.myAny([
  subscribeTheChannel("Mohit"),
  likeTheVideo("Combinators"),
  shareTheVideo("Combinators"),
])
  .then((res) => console.log(res))
  .catch((err) => console.log(err));
