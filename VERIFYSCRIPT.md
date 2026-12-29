# VerifyScript study of D3 Ease

This study checks the annotated JavaScript functions in isolation. Other functions and their calls are outside the proofs.

The study branch includes source refactors. Compare its behavior to a separate checkout of the unmodified base revision `4a37057588130cd791ebaaaf079f1a8f9be2b88e` with `node verifyscript-equivalence.mjs ../base-checkout` (Node 24 or later).

With the [VerifyScript CLI](https://github.com/bhouston/verifyscript) on your path, run this command from the repository root.

```sh
vsc check -p verifyscript.tsconfig.json
```
