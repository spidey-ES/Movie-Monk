const minutesConverter = (time) => {
  const hours = Math.floor(time / 60);
  const leftmin = time % 60;
  const runtime = `${hours}h ${leftmin}m `;
  return runtime;
};

export default minutesConverter;
