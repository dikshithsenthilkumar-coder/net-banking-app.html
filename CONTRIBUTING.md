# Contributing to Advanced Banking System

First off, thank you for considering contributing to Advanced Banking System! 🎉

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check existing issues. When you are creating a bug report, please include as many details as possible:

* **Use a clear and descriptive title**
* **Describe the exact steps to reproduce the problem**
* **Provide specific examples**
* **Describe the behavior you observed and what you expected**
* **Include screenshots if possible**
* **Note your browser and OS**

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion:

* **Use a clear and descriptive title**
* **Provide a detailed description of the suggested enhancement**
* **Explain why this enhancement would be useful**
* **List any alternatives you've considered**

### Pull Requests

* Fill in the required template
* Follow the JavaScript style guide
* Include screenshots in your pull request when appropriate
* End all files with a newline
* Avoid platform-dependent code

## Style Guide

### JavaScript Style Guide

* Use 4 spaces for indentation
* Use camelCase for variable and function names
* Use meaningful variable names
* Add comments for complex logic
* Keep functions small and focused

```javascript
// Good
function calculateLoanPayment(principal, rate, duration) {
    const interest = principal * (rate / 100);
    return principal + interest;
}

// Bad
function calc(p, r, d) {
    return p + (p * r);
}
```

### CSS Style Guide

* Use meaningful class names
* Group related properties
* Use shorthand properties when possible
* Add comments for sections

```css
/* Good */
.transaction-card {
    display: flex;
    padding: 20px;
    background: white;
    border-radius: 8px;
}

/* Bad */
.tc {
    display: flex;padding: 20px;background: white;
}
```

### HTML Style Guide

* Use semantic HTML
* Indent nested elements
* Use double quotes for attributes
* Include alt text for images

## Git Commit Messages

* Use the present tense ("Add feature" not "Added feature")
* Use the imperative mood ("Move cursor to..." not "Moves cursor to...")
* Limit the first line to 72 characters
* Reference issues and pull requests

```
✅ Good commit messages:
- Add loan payment schedule feature
- Fix balance calculation bug
- Update README with deployment instructions

❌ Bad commit messages:
- fixed stuff
- changes
- update
```

## Development Process

1. Fork the repo
2. Create a new branch from `main`
3. Make your changes
4. Test thoroughly
5. Commit with clear messages
6. Push to your fork
7. Submit a pull request

## Testing

Before submitting a pull request:

* Test all features you've modified
* Test on multiple browsers (Chrome, Firefox, Safari)
* Test on mobile devices
* Ensure no console errors
* Verify localStorage functionality

## Code Review Process

The core team reviews Pull Requests regularly. We may suggest changes, improvements, or alternatives. Please respond to feedback promptly.

## Community

* Be respectful and inclusive
* Welcome newcomers
* Provide constructive feedback
* Follow the code of conduct

## Questions?

Feel free to open an issue with the question label!

Thank you for contributing! 🙏
