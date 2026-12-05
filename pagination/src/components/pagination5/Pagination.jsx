export default function Pagination({ page, totalPages, onPageChage }) {
  console.log(page);

  const numbers = getNumbersToDisplayPages(page, totalPages);

  function goTo(target) {
    if (target <= 0 || target > totalPages) return;

    onPageChage(target);
  }

  return (
    <div className="pagination">
      <button>prev</button>
      {numbers.map((item, idx) =>
        item === "..." ? (
          <span className={`elipce-${idx}`}>{item}</span>
        ) : (
          <span
            className={item === page ? "active-page" : ""}
            key={idx}
            onClick={() => goTo(item - 1)}
          >
            {item}
          </span>
        ),
      )}
      <button>next</button>
    </div>
  );
}

function getNumbersToDisplayPages(page, totalPages) {
  const siblingCount = 1;
  const totalPagesToDisplay = siblingCount * 2 + 5;

  if (totalPages < totalPagesToDisplay) {
    return range(1, totalPages);
  }

  const leftSiblings = Math.max(page - siblingCount, 1);
  const rightSiblings = Math.min(page + siblingCount, totalPages);

  const showLeftElips = leftSiblings > 2;
  const showRightElips = rightSiblings < totalPages - 1;

  if (!showLeftElips && showRightElips) {
    const leftRange = range(1, siblingCount * 2 + 3);
    return [...leftRange, "...", totalPages];
  }

  // if we are somewhere in middel
  return [1, "...", ...range(leftSiblings, rightSiblings), "...", totalPages];
}

function range(start, end) {
  const length = end - start + 1;
  return Array.from({ length }, (_, idx) => start + idx);
}
