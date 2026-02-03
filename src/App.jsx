import React from "react";


class Card extends React.Component {
  render() {
    console.log("checksum");
    return (
      <> 
        <header>
          <nav>
            <a href="">Games</a>
            <a href="">Gadgets</a>
            <a href="">Booking</a>
            <a href="">contacts us</a>
          </nav>
        </header>

        <section className="banner">

          <div className="right">

            <h1 style={{ color: "black" }}>Shakthi's Gameteria</h1>
            <h3>welcomes you.!!</h3>

            <p>Gaming is important for life,Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque numquam commodi a accusantium, incidunt natus
              inventore maiores libero tempore quo tenetur? Odit dignissimos officia et harum esse,
              sunt soluta nobis. </p>
            <a href="">Explore more</a>
          </div>
          <div className={"left"}>

          </div>
        </section>
      </>)
  }
}
export default Card



