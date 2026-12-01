function subscribeTheChannel(channelName) {
  return new Promise((resolve, reject) => {
    setTimeout(() => resolve(`Subscribe to ${channelName}`), 2000);
  });
}
function likeTheVideo(video) {
  return new Promise((resolve, reject) => {
    setTimeout(() => reject(`Like the video ${video}`), 1000);
  });
}
function shareTheVideo(video) {
  return new Promise((resolve, reject) => {
    setTimeout(() => resolve(`Share the video ${video}`), 3000);
  });
}

Promise.myAllSettled = function (promises = []) {
  return new Promise((resolve, reject) => {
    const result = [];
    let completed = 0;

    if (promises.length === 0) {
      resolve([]);
      return;
    }

    promises.forEach((promise, index) => {
      Promise.resolve(promise)
        .then((value) => (result[index] = { status: "fulfilled", value }))
        .catch((reason) => (result[index] = { status: "rejected", reason }))
        .finally(() => {
          completed++;
          if (completed === promises.length) {
            resolve(result);
          }
        });
    });
  });
};

Promise.myAllSettled([
  subscribeTheChannel("Mohit"),
  likeTheVideo("Combinators"),
  shareTheVideo("Combinators"),
])
  .then((res) => console.log(res))
  .catch((err) => console.log(err));
