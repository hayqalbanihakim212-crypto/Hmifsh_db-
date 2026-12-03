const loaderMinimumTime = new Promise((resolve) => {
  window.setTimeout(resolve, 500);
});

const pageLoadComplete = new Promise((resolve) => {
  let loadTimeout;
  const finishLoading = () => {
    window.clearTimeout(loadTimeout);
    resolve();
  };

  if (document.readyState === "complete") {
    finishLoading();
    return;
  }

  window.addEventListener("load", finishLoading, { once: true });
  loadTimeout = window.setTimeout(finishLoading, 8000);
});

Promise.all([loaderMinimumTime, pageLoadComplete]).then(() => {
  document.body.classList.remove("page-loading");
  document.body.setAttribute("aria-busy", "false");
});
