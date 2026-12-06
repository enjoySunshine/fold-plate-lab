const M = require('../src/module/main.js');

const plate = M.Bodies.rectangle(0, 0, 10, 10);
M.Body.setVertices(plate, [
  { x: 0, y: 0 },
  { x: 30, y: 0 },
  { x: 30, y: 10 },
  { x: 10, y: 10 },
  { x: 10, y: 30 },
  { x: 0, y: 30 },
]);

function mark(name, point) {
  const query = M.Query.point([plate], point).length > 0 ? 1 : 0;
  const inside = M.Vertices.contains(plate.vertices, point) ? 1 : 0;
  process.stdout.write(name + '-query ' + query + '\n');
  process.stdout.write(name + '-inside ' + inside + '\n');
}

mark('corner', { x: -6, y: -6 });
mark('foot', { x: 9, y: -6 });
mark('stem', { x: -6, y: 9 });
mark('notch', { x: 9, y: 9 });
mark('out', { x: -16, y: -6 });

const tile = M.Bodies.rectangle(0, 0, 10, 10);
process.stdout.write('tile-query ' + (M.Query.point([tile], { x: 0, y: 0 }).length > 0 ? 1 : 0) + '\n');
process.stdout.write('tile-inside ' + (M.Vertices.contains(tile.vertices, { x: 0, y: 0 }) ? 1 : 0) + '\n');
process.stdout.write('tile-far-query ' + (M.Query.point([tile], { x: 6, y: 0 }).length > 0 ? 1 : 0) + '\n');
process.stdout.write('tile-far-inside ' + (M.Vertices.contains(tile.vertices, { x: 6, y: 0 }) ? 1 : 0) + '\n');

function nailLines(name, constraint) {
  const world = M.Constraint.pointAWorld(constraint);
  process.stdout.write(name + '-x ' + world.x.toFixed(1) + '\n');
  process.stdout.write(name + '-y ' + world.y.toFixed(1) + '\n');
  process.stdout.write(name + '-len ' + M.Constraint.currentLength(constraint).toFixed(3) + '\n');
}

const board = M.Bodies.rectangle(0, 0, 40, 20, { isStatic: true });
const turned = M.Constraint.create({
  bodyA: board,
  pointA: { x: 20, y: 0 },
  pointB: { x: 80, y: 0 },
  length: 60,
});
M.Body.setAngle(board, Math.PI / 2);
nailLines('nail', turned);

const flatBoard = M.Bodies.rectangle(0, 0, 40, 20, { isStatic: true });
const flat = M.Constraint.create({
  bodyA: flatBoard,
  pointA: { x: 20, y: 0 },
  pointB: { x: 80, y: 0 },
  length: 60,
});
nailLines('flat', flat);
