import "./PlayByPlayCard.css"

const PlayByPlayCard = () => {
  const temp = [1, , 3, 2, 3, 4]

  return(
    <div className="pbp-cards">
      {temp.map((temp) => (
        <div className="pbp-card">
          {/* POSTED ON  */}
          
        </div>
      ))}
    </div>
  )
}

export default PlayByPlayCard;