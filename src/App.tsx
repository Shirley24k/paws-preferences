import Lottie from "lottie-react";
import { useEffect, useState } from "react";
import "./App.css";
import catPawLoading from "./assets/cat paw loading.json";
import { CatCard } from "./CatCard";
import { Summary } from "./Summary";

function App() {
  const [cats, setCats] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [likedCats, setLikedCats] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => fetchCatsImages(), []);

  //Load 10 random cat images from Cataas
  const fetchCatsImages = () => {
    fetch(
      `https://cataas.com/api/cats?limit=10&skip=${Math.floor(Math.random() * 100)}`,
    )
      .then((res) => res.json())
      .then((data: Array<{ id: string }>) => {
        setCats(data.map((cat) => cat.id));
        setLoading(false);
      })
      .catch((error) => console.error("Failed to fetch cats", error));
  };

  //Swipe right for like, left for dislike
  const handleSwipe = (direction: "left" | "right") => {
    if (direction === "right") {
      setLikedCats((prevLikedCats) => [...prevLikedCats, cats[currentIndex]]);
    }
    setCurrentIndex(currentIndex + 1);
  };

  //Reset the index and image array
  const handleRestart = () => {
    setCurrentIndex(0);
    setLikedCats([]);
    setLoading(true);
    fetchCatsImages();
  };

  if (loading) {
    return (
      <div className="page-shell">
        <div className="loading-wrap">
          <Lottie
            animationData={catPawLoading}
            loop={true}
            autoplay={true}
            className="w-1/6 h-1/6"
          />
          <p>Finding cute cats...</p>
        </div>
      </div>
    );
  }

  //Return summary when all cats are swiped
  if (cats.length > 0 && currentIndex >= cats.length) {
    return <Summary likedCats={likedCats} onRestart={handleRestart}></Summary>;
  }

  return (
    <div className="page-shell">
      <section className="app-card">
        <h2 className="app-title">Paws & Preferences</h2>
        <p className="app-progress">
          {currentIndex + 1}/{cats.length || 10}
        </p>
        <p className="app-hint">Swipe right to like, left to pass</p>
        {cats.length > 0 && currentIndex < cats.length && (
          <div className="card-stage">
            <CatCard
              key={cats[currentIndex]}
              id={cats[currentIndex]}
              onSwipe={handleSwipe}
            ></CatCard>
          </div>
        )}
      </section>
    </div>
  );
}

export default App;
