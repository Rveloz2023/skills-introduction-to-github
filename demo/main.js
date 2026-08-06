const header = document.querySelector(".site-header");

const headroom = new Headroom(header, {
  offset: 200,
  tolerance: 5,
  classes: {
    initial: "headroom",
    pinned: "headroom--pinned",
    unpinned: "headroom--unpinned",
  },
});

headroom.init();
