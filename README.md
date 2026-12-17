# CPSC 210 Textbook companion code

Practise the ideas in each chapter of the [CPSC 210 Textbook](https://ubccpsc.github.io/210/) by building an ice cream shop.
The shop starts small in Ch01 and grows with each chapter through Ch22.

## Set up the code

Before you begin, install Node 24 LTS and VS Code.
If you use nvm, enter `nvm install lts/krypton` to install Node.

1. Open VS Code, then choose Terminal > New Terminal.
2. Turn on the version of pnpm that the code uses:

   ```
   corepack enable
   ```

3. Copy the code to your computer:

   ```
   git clone https://github.com/ubccpsc/210-textbook-activities.git
   ```

4. Go to the folder you copied:

   ```
   cd 210-textbook-activities
   ```

5. Install the packages the code needs:

   ```
   pnpm install
   ```

6. Go to the first activity:

   ```
   pnpm goto ch01.1
   ```

7. Choose File > Open Folder, then select the `210-textbook-activities` folder.

   VS Code opens the code. From now on, Terminal > New Terminal opens a terminal in the `210-textbook-activities` folder.

## Go to an activity

The code is organized by chapter, and each chapter has several activities.
A chapter's activities are in a Markdown file in the `activities` folder.
Each activity has a tag for navigating:

- `ch04.1` is the starting code for activity 1 of Ch04, `ch04.2` is the starting code for activity 2, and so on.
- `ch04.end` is Ch04 with every activity done.
- `ch05.1` starts from `ch04.end`, with the Ch05 activities and sometimes new parts of the shop added.

To go to an activity, enter `pnpm goto` followed by the tag for the activity in the VS Code terminal. For example, for activity 3 of Ch04, enter:

```
pnpm goto ch04.3
```

To see the list of activities and choose one, enter `pnpm goto` without any arguments.

Go to each activity before you start it (for example `pnpm goto ch04.2` when you finish activity 1), since the activity may require new code.

The starting code for each activity includes the solutions to the activities before it. If you get stuck, you can go to the next activity and carry on from working code.

You can freely switch between activities.
Before you go to another activity, `pnpm goto` saves your changes on a branch, so your work is still there when you return.

To start an activity over, enter `pnpm goto ch04.3 --fresh`. Your earlier work on it is saved on a branch named `saved/ch04.3`, and you get a fresh copy of the starting code.

## Test and check your code

In the VS Code terminal:

- To run the tests, enter `pnpm test`.
- To check your code for style problems, enter `pnpm lint`.
- To check your code for type errors, enter `pnpm build`.

## Licence

Copyright © 2026 [Reid Holmes](https://www.cs.ubc.ca/~rtholmes/) and [Caroline Lemieux](https://www.carolemieux.com).

This code is licensed under a [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International License](https://creativecommons.org/licenses/by-nc-sa/4.0/) (CC BY-NC-SA 4.0), the same licence as the CPSC 210 Textbook.
You can share and adapt it if you give appropriate credit, don't use it commercially, and license your adaptations under the same terms.
The full legal code is in [LICENSE](LICENSE).
