export async function fetchProducts( name: string ): Promise<{ name: string; stock: number }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        name,
        stock: Math.floor(Math.random() * 1000),
      });
    }, 1000);
  });
}
