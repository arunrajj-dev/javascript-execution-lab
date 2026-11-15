const moduleValue = 'module';
export function scopeLookup() {
  const value = 'outer';
  function lookup() {
    return value;
  }
  function caller() {
    const value = 'caller';
    return [lookup(), value];
  }
  let block;
  {
    const value = 'block';
    block = value;
    var functionValue = 'function';
  }
  return [moduleValue, ...caller(), block, functionValue];
}
export function hoisting() {
  const before = variable;
  var variable = 'ready';
  const declaration = declared();
  function declared() {
    return 'callable';
  }
  let expressionError;
  try {
    expression();
  } catch (error) {
    expressionError = error.name;
  }
  var expression = function () {
    return 'later';
  };
  return [before, variable, declaration, expressionError, expression()];
}
export function temporalDeadZone() {
  try {
    const read = value;
    let value = 1;
    return read;
  } catch (error) {
    return error.name;
  }
}
export function bindings() {
  const object = { count: 0 };
  object.count++;
  let reassignment;
  try {
    object = {};
  } catch (error) {
    reassignment = error.name;
  }
  return [object.count, reassignment, Object.hasOwn(globalThis, 'moduleValue')];
}
if (import.meta.main) {
  console.log(JSON.stringify(scopeLookup()));
  console.log(JSON.stringify(hoisting()));
  console.log('TDZ:', temporalDeadZone());
  console.log(JSON.stringify(bindings()));
}
