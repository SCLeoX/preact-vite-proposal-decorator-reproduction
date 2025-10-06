export function reproduction() {
  let initializerWasCalled = false;

  function decorator(method: any, ctx: ClassMethodDecoratorContext<any, any>) {
    ctx.addInitializer(function () {
      console.info("Initializer called!");
      initializerWasCalled = true;
    });
    return method;
  }

  abstract class A {
    abstract a: number; // <-- Note, commenting out this completely unrelated abstract field fixes the issue (i.e. the initializer will be called.) Removing the "abstract" also works.

    @decorator
    method() {}
  }

  class B extends A {
    a = 1;
  }
  const b = new B();

  console.info("Was initializer called?:", initializerWasCalled);
}

export function reproduction2() {
  class C {
    constructor(public someValue: number) {}
    public valueString = this.someValue.toFixed(2);
  }

  const c = new C(100);
  console.info("cString", c.valueString);
}
