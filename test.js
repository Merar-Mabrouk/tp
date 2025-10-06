const main = (container) => {

  const svg = d3
    .select(container)
    .append("svg")
    .attr("width", 900)
    .attr("height", 600)
    .style("background-color", "gray");

  // Group for the face
  const faceGroup = svg
    .append("g")
    .attr("transform", "translate(450, 300)");

    faceGroup
        .append("circle")
        .attr("r", 250)
        .attr("fill", "#ffeb99")
        .attr("stroke", "black");

    faceGroup.append("circle")
             .attr("cx", -90)
             .attr("cy", -70)
             .attr("r", 30)
             .attr("fill","black")
             .attr("stroke","black");
    faceGroup.append("circle")
             .attr("cx", 90)
             .attr("cy", -70)
             .attr("r", 30)
             .attr("fill","black")
             .attr("stroke","black");
    faceGroup
      .append("line")
      .attr("x1", -115)
      .attr("y1", -115) // start point (left eyebrow)
      .attr("x2", -70)
      .attr("y2", -115)
      .attr("stroke-width", 5)
      .attr("r", 30)
      .attr("fill", "black")
      .attr("stroke", "black");     
    
    faceGroup
      .append("line")
      .attr("x1", 115)
      .attr("y1", -115) // start point (left eyebrow)
      .attr("x2", 70)
      .attr("y2", -115)
      .attr("stroke-width", 5)
      .attr("r", 30)
      .attr("fill", "black")
      .attr("stroke", "black");       
};

const container = document.getElementById("smth");
main(container);
