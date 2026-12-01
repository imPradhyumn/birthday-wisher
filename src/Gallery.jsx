import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Play, Pause } from "lucide-react";
import "./gallery.css";

const SONG_START_SECONDS = 27.4;
const SONG_END_SECONDS = 59.5;

const Gallery = () => {

  const moments = [
    { start: 0, text: "क़ाबिल-ए-तारीफ़ तू, तारीफ़ तू", photo: "/images/1.JPG" },
    { start: 3, text: "अप्सराओं जैसी हू-ब-हू, हू-ब-हू", photo: "/images/2.jpg" },
    { start: 7.64, text: "दिखे निगाहों को तू कू-ब-कू, कू-ब-कू", photo: "/images/11.jpg" },
    { start: 11.7, text: "तेरा असर हर-दम रू-ब-रू", photo: "/images/4.jpg" },
    { start: 16.22, text: "महबूबा, मैं दीवाना", photo: "/images/5.jpg" },
    { start: 18.33, text: "I just wanna tell you, जानाँ", photo: "/images/6.jpg" },
    { start: 20.47, text: "तेरी अदाओं के क़तरे शबनमी", photo: "/images/7.jpg" },
    { start: 24.41, text: "दिलरुबा", photo: "/images/10.jpg" },
    { start: 25.48, text: "दिलनशीं", photo: "/images/16.jpg" },
    { start: 26.79, text: "बा-ख़ुदा, तू हसीं", photo: "/images/12.jpg" },
    { start: 28.66, text: "तेरे जैसी हूर ना कोई (ना कोई)", photo: "/images/9.jpg" },
    { start: 30, text: "😋", photo: "/images/cat.jpeg" },
  ];

  const audioRef = useRef();
  const momentRefs = useRef([]);
  const [musicOn, setMusicOn] = useState(false);
  const [activeMomentIndex, setActiveMomentIndex] = useState(-1);

  useEffect(() => {
    if (activeMomentIndex < 0) return;
    momentRefs.current[activeMomentIndex]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }, [activeMomentIndex]);

  const toggleMusic = async () => {
    if (!audioRef.current) {
      const audio = new Audio("/dilruba.mp3");
      audio.loop = false;
      audio.volume = 0.75;

      const updateActiveMoment = () => {
        if (audio.currentTime >= SONG_END_SECONDS && !audio.paused) {
          audio.pause();
          audio.currentTime = SONG_END_SECONDS;
          setMusicOn(false);
        }

        const elapsed = audio.currentTime - SONG_START_SECONDS;
        let nextIndex = -1;

        for (let i = 0; i < moments.length; i += 1) {
          if (moments[i].start > elapsed) break;
          nextIndex = i;
        }

        setActiveMomentIndex(nextIndex);
      };

      audio.addEventListener("timeupdate", updateActiveMoment);
      audio.addEventListener("playing", updateActiveMoment);
      audio.addEventListener("ended", () => {
        audio.currentTime = SONG_START_SECONDS;
        setActiveMomentIndex(-1);
        setMusicOn(false);
      });

      if (audio.readyState >= 1) {
        audio.currentTime = SONG_START_SECONDS;
      } else {
        audio.addEventListener(
          "loadedmetadata",
          () => (audio.currentTime = SONG_START_SECONDS),
          { once: true },
        );
      }

      audioRef.current = audio;
    }
    if (musicOn) {
      audioRef.current.pause();
      setMusicOn(false);
    } else {
      try {
        if (audioRef.current.currentTime >= SONG_END_SECONDS) {
          audioRef.current.currentTime = SONG_START_SECONDS;
          setActiveMomentIndex(-1);
        }
        await audioRef.current.play();
        setMusicOn(true);
      } catch {
        alert("Couldn't play the song. Check that public/dilruba.mp3 exists.");
      }
    }
  };

  return (
    <section className="memories section-wrap" id="memories">
      <p style={{ textAlign: "center", fontSize: "20px" }}>
        This is what Universe made you
      </p>

      <button id="play-btn" onClick={toggleMusic}>
        {!musicOn ? <Play /> : <Pause />}
        {!musicOn ? "Play..." : "Pause..."}
      </button>

      <div className="gallery-grid song-moments-grid" aria-live="polite">
        {moments.slice(0, activeMomentIndex + 1).map((moment, index) => (
          <article
            key={moment.start}
            ref={(element) => {
              momentRefs.current[index] = element;
            }}
            className={`photo-card photo-${index % 6} lyric-photo`}
          >
            <div className="photo-frame song-moment-frame">
              <img src={moment.photo} alt={`Photo for ${moment.text}`} />
            </div>
            <p className="song-moment-caption">{moment.text}</p>
          </article>
        ))}
      </div>

      {/* <div className="gallery-grid">
        {memories.map((item, i) => (
          <PhotoCard
            key={item.image}
            item={item}
            index={i}
            onClick={() => setActivePhoto(i)}
          />
        ))}
      </div> */}

      <Link to={"/cards"} className="next-button">
        Next
        <ArrowRight size={"20px"} />
      </Link>
    </section>
  );
};

export default Gallery;
