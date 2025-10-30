

export function arrayMoveImmutable<T>(arr: T[], fromIndex: number, toIndex: number): T[] {
  const newArr = [...arr];
  const [movedItem] = newArr.splice(fromIndex, 1);
  newArr.splice(toIndex, 0, movedItem);
  return newArr;
}