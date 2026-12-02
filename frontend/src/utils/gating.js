// Aturan buka-kunci alur belajar.
// Modul 1..6 terbuka bebas (tidak perlu pretest dulu, tidak harus berurutan).
// Posttest juga terbuka bebas; hanya tertutup setelah dikumpulkan (hasilnya bisa dilihat).
export function computeGates({ attempts, progress }, modules) {
  const preDone = attempts.pre?.status === 'submitted';
  const postDone = attempts.post?.status === 'submitted';
  const doneCount = modules.filter((m) => progress[m.id]?.done).length;
  const allModulesDone = doneCount === modules.length;
  const moduleOpen = () => true;
  return {
    preDone,
    postDone,
    doneCount,
    allModulesDone,
    moduleOpen,
    postOpen: !postDone,
  };
}
