function addRecommendation() {

    // Get the input element
    let recommendation = document.getElementById("recommendationInput");

    // Check if the recommendation is not empty
    if (recommendation.value.trim() !== "") {

        // Create a new recommendation div
        let newRecommendation = document.createElement("div");
        newRecommendation.className = "recommendation";

        // Add quotation marks around the recommendation
        newRecommendation.innerHTML = '"' + recommendation.value + '"';

        // Append it to the recommendations list
        document.getElementById("recommendation-container").appendChild(newRecommendation);

        // Clear the input field
        recommendation.value = "";

        // Show popup
        showPopup(true);
    }
}

function showPopup(show) {

    if (show) {
        alert("Thank you for leaving a recommendation!");
    }

}