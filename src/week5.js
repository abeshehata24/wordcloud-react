import React, { Component } from "react";
import * as d3 from "d3";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      data: [
        { technology: "Excel", count: 1078 },
        { technology: "Tableau", count: 852 },
        { technology: "PowerPoint", count: 681 },
        { technology: "R", count: 561 },
        { technology: "Python", count: 530 }
      ]
    };
  }

  componentDidMount() {
    // Create a div element and append it to the body. This div will be positioned absolutely and initially hidden
    const tooltip = d3.select("body").append("div").attr("class", "tooltip").style("position", "absolute") // for precise positioning
      .style("background", "black").style("color", "white").style("padding", "18px").style("border-radius", "4px").style("font-size", "12px").style("display", "none");

    d3.select("svg").selectAll("rect").data(this.state.data)
      .join("rect")
      .attr('x', 0)
      .attr('y', (d, i) => i * 51)
      .attr('height', 50)
      .attr('width', (d, i) => d.count)
      .attr('fill', 'orange')
      .on("mouseover mousemove", (event,d) => {
        console.log(d)

      // show the tooltip by changing display property
      tooltip.style("display", "block")
      
      // set 10px right of cursor
      .style("left", event.pageX+"px")
      // set 30px above cursor
      .style("top", event.pageY+"px")

      // add html content
      .html("<p> Technology: " + d.technology +"</p> <p> count: "+ d.count +"</p>")
      })

      .on("mouseout", () => {            
        // Hide the tooltip when mouse leaves the circle
        tooltip.style("display", "none")
      });
  }

  render() {
    return (
      <div className="responsive-svg-container">
        <svg viewBox="0 0 1200 1600">
          <rect></rect>
          <rect></rect>
          <rect></rect>
        </svg>
      </div>
    );
  }
}

export default App;

















/*
import React, { Component } from "react";
import * as d3 from "d3";

class App extends Component {

  componentDidMount() {
    const myData = [
      { technology: "Excel", count: 1078 },
      { technology: "Tableau", count: 852 },
      { technology: "PowerPoint", count: 681 },
      { technology: "R", count: 561 },
      { technology: "Python", count: 530 }
    ];

    d3.select("svg")
      .selectAll("rect")
      .data(myData)
      .join(
        enter => enter.append("rect")
          .attr("x", 20)
          .attr("y", (d, i) => i * 35)
          .attr("width", (d, i) => d.count)
          .attr("height", 30)
          .attr("fill", "steelblue"),
        update => update.attr("fill", "orange")
          .attr("x", 20)
          .attr("y", (d, i) => i * 35)
          .attr("width", (d, i) => d.count)
          .attr("height", 30),
        exit => exit.remove(),
          
      )
      

    //console.log(d3.selectAll("rect"));

  }

  render() {
    return (
      <div className="responsive-svg-container">
        <svg viewBox="0 0 1200 1600">
          <rect></rect>
          <rect></rect>
          <rect></rect>
          <rect></rect>
          <rect></rect>
          <rect></rect>
  
        </svg>
      </div>
    );
  }
}

export default App;




*/













/*
  1. CREATE TOOLTIP ELEMENT:
     - Use d3.select("body").append("div") to create a div element that will serve as the tooltip
     - Set position absolute to allow precise placement with left/top CSS properties
     - Initially hide with display: none or opacity: 0
     - Style with background, color, padding, border-radius, etc.
  
  2. ATTACH EVENT LISTENERS:
     - Use .on("mouseover", callback) to show tooltip on hover
     - Use .on("mouseout", callback) to hide tooltip when leaving
     - Use .on("mousemove", callback) to update position while moving
  
  3. POSITION THE TOOLTIP:
     - event.pageX: Gets the exact horizontal pixel position of the mouse cursor
     - event.pageY: Gets the exact vertical pixel position of the mouse cursor
     - Add positive offset to X (+10px) to move tooltip right of cursor
     - Add negative offset to Y (-30px) to move tooltip above cursor
     - Use .style("left", x + "px") to set horizontal position of the tooltip (CSS left property)
     - Use .style("top", y + "px") to set vertical position of the tooltip (CSS top property)
*/
/*
class TooltipComponent extends Component {
  componentDidMount() {
    // Create a div element and append it to the body. This div will be positioned absolutely and initially hidden
    const tooltip = d3.select("body").append("div").attr("class", "tooltip").style("position", "absolute") // for precise positioning
      .style("background", "black").style("color", "white").style("padding", "18px").style("border-radius", "4px").style("font-size", "12px").style("display", "none");

    d3.selectAll("circle")
    .on("mouseover mousemove", (event) => {
      // show the tooltip by changing display property
      tooltip.style("display", "block")
      // add html content
      .html("<p>Hello World</p>")
      // set 10px right of cursor
      .style("left", event.pageX+"px")
      // set 30px above cursor
      .style("top", event.pageY+"px")
      })

      .on("mouseout", () => {            
        // Hide the tooltip when mouse leaves the circle
        tooltip.style("display", "none")
      });
  }

  render() {
    return (
        <svg id="tooltip-svg" width="400" height="250">
          <circle cx="100" cy="80" r="25" fill="steelblue" stroke="#333" strokeWidth="2" />          
          <circle cx="200" cy="80" r="40" fill="steelblue" stroke="#333" strokeWidth="2" />
          <circle cx="300" cy="80" r="35" fill="steelblue" stroke="#333" strokeWidth="2" />
        </svg>
    );
  }
}
export default TooltipComponent;

*/










/*
import React, { Component } from "react";
import * as d3 from "d3";

class App extends Component {
  componentDidMount() {
    
    // Example 1: Select the first circle element and change its color
    //d3.select('circle').attr('fill','red')

    // Example 2: Select ALL circle elements and change their colors
    //d3.selectAll('circle').attr('fill', 'red')

    // Example 3: Select elements by CSS class - targets circles with class "c3"
    //d3.selectAll('.c3').attr('fill','red')
    
    // Example 4: Select element by ID - targets the circle with id "c_id4"
    //d3.selectAll('#c_id4').attr('fill','red')

    // Example 5: Descendant selector - targets circles inside elements with class "mysvg"
    //d3.select('.mysvg').selectAll('circle').attr('fill', 'red')
    
    // Example 6: Modify text content of a div element
    //d3.select(".mydiv").text("Hello")
    
    // Example 7: Insert HTML content into a div element
    //d3.select(".mydiv").html("<p>paragraph 1</p> <p>paragraph 2</p>")


    // d3.select(".mysvg").append("circle").attr("cx",230).attr("cy",140).attr("r",40).attr("fill", "orange").attr("opacity",0.5)

    d3.select(".mysvg2").selectAll("circle").on("click", ()=>{
      alert("circle clicked")
    })

  }
  
  render() {
    return (
      <div>
        <svg className="mysvg" width="760" height="200">
          <circle cx="120" cy="50" r="30" fill="steelblue" />
          <circle cx="240" cy="50" r="30" fill="steelblue" />
          <circle className="c3" cx="120" cy="150" r="30" fill="gray" />
          <circle id="c_id4" cx="240" cy="150" r="30" fill="gray" />
        </svg>

        <svg className="mysvg2" width="760" height="200">
          <circle cx="120" cy="50" r="30" fill="green" />
          <circle cx="240" cy="50" r="30" fill="green" />
          <circle className="c3" cx="120" cy="150" r="30" fill="gray" />
          <circle id="c_id4" cx="240" cy="150" r="30" fill="gray" />
        </svg>

        <div className="mydiv"></div>
      </div>
    );
  }
}

export default App;

*/