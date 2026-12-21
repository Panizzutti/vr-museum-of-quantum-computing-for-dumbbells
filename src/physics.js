// Single-qubit Bloch coordinates for the two-path experiment. Ignoring the
// result of a vertical measurement erases the off-diagonal terms (x and y).
export function circuit(gates) {
  let x = 0,
    y = 0,
    z = 1
  for (const gate of gates) {
    if (gate === 'H') [x, y, z] = [z, -y, x]
    else if (gate === 'read') [x, y] = [0, 0]
    else if (gate === 'Z') [x, y] = [-x, -y]
    else throw Error('Unsupported gate ' + gate)
  }
  return { x, y, z, zero: (1 + z) / 2 }
}
export function checkLinks(bits) {
  return [bits[0] !== bits[1], bits[1] !== bits[2]]
}
export const noFault = (count, rate = 0.001) => Math.pow(1 - rate, count)
