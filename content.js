setInterval(function () {
  const tags = document.getElementsByTagName("ytd-notification-renderer");
  console.log("MY SWEET TAGS", tags.length, tags);
  for (let i = 0; i < tags.length; i++) {
    if (tags[i].innerText.indexOf("#Shorts") != -1) {
      tags[i].remove();
      console.log("this is shorts", tags[i].innerText);
    } else {
      console.log("this isnt", tags[i].innerText);
    }
    // console.log("THIS_IS_TAGS[i]", );
  }
}, 1000);
