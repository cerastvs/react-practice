export default function Game({ images, shuffleImages, updateScore }) {
  return (
    <div className="container">
      {images.map((hero) => (
        <div className="card">
          <img
            src={hero.img}
            key={hero.id}
            alt={hero.name}
            onClick={() => {
              shuffleImages();
              updateScore(hero.id);
            }}
          />
        </div>
      ))}
    </div>
  );
}
