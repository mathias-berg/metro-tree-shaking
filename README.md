# Problem with tree shaking

This repo is using the starter template with React Navigation.
Two packages has been added that Metro just completely removes when tree shaking is enabled.

Build the project without tree shaking with `yarn build:web`.
Run `yarn serve` to start a local server with the production build. Everything should work ok.

Build the project with tree shaking with `yarn build:web:treeshaking`.
Run `yarn serve` again.
Now you will have a blank page, open devtools for error messages.
Also check the bundled .js file and search for `@legendapp/motion` and `@react-navigation/devtools`. They are nowhere to be find in the bundle.








