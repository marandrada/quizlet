const Counter = ({ count, label }) => {
  return (
    <div
      className={`w-8 h-8 text-md font-medium inline-flex justify-center items-center border-1
                    ${label === 'like' ? 'rounded-l-full border-green-400 bg-green-50 text-green-600' : 'rounded-r-full border-orange-400 bg-orange-50 text-orange-600'}`}
    >
      {count}
    </div>
  );
};
export default Counter;
