# Video

```hugo
{{< video youtube="https://www.youtube.com/watch?v=aqz-KE-bpKQ" title="Big Buck Bunny" poster="forest.jpg" >}}
{{< video src="tour.mp4" title="A tour of the house" poster="house.jpg" >}}
{{< video src="lake.mp4" title="The lake in the morning" loop="true" ratio="21:9" full="true" >}}
```

![YouTube video before the click](/screenshots/video.webp)

| Parameter | Meaning | Default |
| --- | --- | --- |
| `youtube` | Address or ID of a YouTube video | |
| `src` | Your own MP4: next to the page, in `assets/` or in `static/` | |
| `title` | Required. Shown on YouTube videos, read aloud by screen readers. | |
| `poster` | Picture before the start | |
| `caption` | Text below | |
| `ratio` | `16:9`, `4:3`, `1:1`, `9:16`, `21:9` | `16:9` |
| `width` | Maximum width in pixels | `1200`, for `9:16` `380` |
| `start` | Start at this second | `0` |
| `loop` | With `src`: plays silently again and again while it is visible | `false` |
| `subtitles` | With `src`: VTT file with subtitles | |
| `full` | Full width of the window, only directly on the page | `false` |

Give either `youtube` or `src`.

## YouTube and privacy

Nothing is loaded from YouTube before the click, not even the preview picture. A note says that data goes to Google. Set `params.video.privacy: /privacy/` to add a link to your privacy policy, and mention YouTube there. After the click, the video plays from `youtube-nocookie.com`. Without JavaScript, the button opens YouTube.

## Your own files

- Keep them small: a minute in 1280 × 720 should be around 10 MB. `ffmpeg -i in.mov -vf scale=1280:-2 -crf 26 -movflags +faststart out.mp4` does it.
- Without a `poster`, the browser loads the beginning of the video to show the first frame. With one, nothing is loaded before the start.
- Loops do not start if the visitor's system asks for reduced motion.
- Large files bloat the Git repository. For long films, YouTube is the better place.
