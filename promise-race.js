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

Promise.myRace = function (promises = []) {
  return new Promise((resolve, reject) => {
    promises.forEach((promise) => {
      Promise.resolve(promise)
        .then((res) => resolve(res))
        .catch((err) => reject(err));
    });
  });
};

Promise.myRace([
  subscribeTheChannel("Mohit"),
  likeTheVideo("Combinators"),
  shareTheVideo("Combinators"),
])
  .then((res) => console.log(res))
  .catch((err) => console.log(err));
