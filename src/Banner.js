import React from 'react'
import "./Banner.css"

function Banner() {

    function truncate(string, n) {
        return string?.length > n ? string.substr(0, n-1) + "..." : string;
    }

  return (
    <header 
        className="banner" 
        style={{
            backgroundSize: "cover",
            backgroundImage: `url("https://butlertill.com/wp-content/uploads/2024/07/BT_Netflix_Banner.png")`,
            backgroundPosition: "center center",
        }}>
            <div className="banner__contents">
                <h1 className="banner__title">Movie Name</h1>
                <div className="banner__buttons">
                    <button className="banner__button">Play</button>
                    <button className="banner__button">My List</button>
                </div>
                <h1 className="banner__description">
                    {truncate("This is a description for the movie. It can be a few lines long and will give the user an idea of what the movie is about. Everything from here is hidden", 150)}
                </h1>
            </div>
            <div className="banner--fadeBottom"/>
    </header>
  )
}

export default Banner