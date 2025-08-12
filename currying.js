function handleClick(userId) {
  return function(event) {
    console.log("User clicked:", userId);
  };
}

