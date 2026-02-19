console.log("main.js loaded");

import { multiply } from "./utils.js";

const tfvis = window.tfvis;

export async function fetchAndVisualizeUsers() {
  try {
    console.log("Fetching users...");

    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const users = await response.json();

    const data = users.map((user) => ({
      x: user.id,
      y: user.username.length,
    }));

    const surface = {
      name: "Username Length by User",
      tab: "User Analytics",
    };

    tfvis.render.linechart(
      surface,
      { values: data },
      {
        xLabel: "User ID",
        yLabel: "Username Length",
        height: 400,
      }
    );

    console.log("Multiply test:", multiply(2, 3, 4));
  } catch (error) {
    console.error("Visualization error:", error);
    alert("Failed to load data. Check console.");
  }
}

window.runVisualization = fetchAndVisualizeUsers;
