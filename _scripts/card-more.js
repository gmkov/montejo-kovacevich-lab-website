/*
  show a "read more" button on cards whose text is cut off, to expand them.
*/

{
  // is element's text clamped (cut off)
  const isClamped = (element) =>
    element && element.scrollHeight > element.clientHeight + 1;

  const update = () => {
    for (const card of document.querySelectorAll(".card")) {
      const button = card.querySelector(".card-more");
      if (!button || card.hasAttribute("data-expanded")) continue;
      const texts = card.querySelectorAll(
        ".card-title, .card-subtitle, .card-description"
      );
      button.hidden = ![...texts].some(isClamped);
    }
  };

  const onClick = (event) => {
    const button = event.target.closest(".card-more");
    if (!button) return;
    const card = button.closest(".card");
    const expanded = !card.hasAttribute("data-expanded");
    card.toggleAttribute("data-expanded", expanded);
    button.setAttribute("aria-expanded", String(expanded));
    button.textContent = expanded ? "Show less" : "Read more";
  };

  window.addEventListener("load", update);
  window.addEventListener("resize", update);
  document.addEventListener("click", onClick);
}
