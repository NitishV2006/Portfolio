try {
  console.log(require.resolve('vite'));
} catch (e) {
  console.error(e);
  process.exit(1);
}
