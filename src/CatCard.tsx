import TinderCard from "react-tinder-card";

type CatCardProps = {
    id: string;
    onSwipe: (direction: "left" | "right") => void;
};

export const CatCard = ({ id, onSwipe }: CatCardProps) => {
    return (
        <TinderCard 
        onSwipe={(dir) => onSwipe(dir === "right" ? "right" : "left")}
        preventSwipe={["up", "down"]}
        swipeRequirementType="position"
        swipeThreshold={80}
        >
            <div className="cat-card-wrap">
                <img src={`https://cataas.com/cat/${id}?type=square`} alt="cat" className="cat-card-image" draggable="false"/>
            </div>
        </TinderCard>
    );
};
