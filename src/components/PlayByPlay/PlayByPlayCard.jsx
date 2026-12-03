import "./PlayByPlayCard.css"

const PlayByPlayCard = () => {
  const temp = [1, , 3, 2, 3, 4]

  return(
    <div className="pbp-cards">
      {temp.map((temp) => (
        <div className="pbp-card">
          {/* POSTED ON  */}
          <span>1m ago</span>

          {/* IMAGE / DESCRIPTION  */}
          <div className="pbp-description-wrapper">
            <div className="pbp-img">

            </div>

            <div className="pbp-desc">
              <span>Description</span>

              <span>LeBron James • 10 pts</span>
            </div>
          </div>

          {/* SCORE / QTR  */}
          <div className="pbp-score">
            10
          </div>
        </div>
      ))}
    </div>
  )
}

export default PlayByPlayCard;