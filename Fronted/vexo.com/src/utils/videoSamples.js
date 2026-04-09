export const showcaseVideos = [
  "https://huggingface.co/spaces/multimodalart/stable-video-diffusion/resolve/a3f8f4687c5bbb81992ca54d2679a78ecfedddd2/outputs/000000.mp4",
  "https://huggingface.co/spaces/multimodalart/stable-video-diffusion/resolve/a3f8f4687c5bbb81992ca54d2679a78ecfedddd2/outputs/000001.mp4",
  "https://huggingface.co/spaces/multimodalart/stable-video-diffusion/resolve/a3f8f4687c5bbb81992ca54d2679a78ecfedddd2/outputs/000002.mp4",
  "https://huggingface.co/spaces/multimodalart/stable-video-diffusion/resolve/a3f8f4687c5bbb81992ca54d2679a78ecfedddd2/outputs/000003.mp4",
  "https://huggingface.co/spaces/multimodalart/stable-video-diffusion/resolve/a3f8f4687c5bbb81992ca54d2679a78ecfedddd2/outputs/simple_video_sample/svd_xt/000000.mp4",
  "https://huggingface.co/spaces/multimodalart/stable-video-diffusion/resolve/a3f8f4687c5bbb81992ca54d2679a78ecfedddd2/outputs/000005.mp4",
];

export const dashboardVideos = showcaseVideos.slice(0, 6);

export const editorGeneratedVideos = showcaseVideos.slice(0, 6).map((src, index) => {
  const durations = ["0:28", "0:15", "0:30", "0:22", "0:59", "0:18"];
  const dates = ["Today", "Yesterday", "2 days ago", "3 days ago", "4 days ago", "5 days ago"];

  return {
    id: index + 1,
    duration: durations[index],
    date: dates[index],
    src,
  };
});
