# PortfolioSite

Static site for myself and the various things I want to share

## Requirements

- Ruby
- Bundler

On macOS, you can install Ruby and Bundler using Homebrew:

```bash
brew install ruby
gem install bundler
```

You may need to use `rbenv` to install a version of Ruby that works with Bundler. 

For example: 
```bash
brew install rbenv
rbenv install 3.3.6
rbenv global 3.3.6
```

## Setup

```bash
bundle install
bundle exec jekyll serve
```

## Updating the resume

`/resume/` shows images pre-rendered from the PDF, so re-render them after replacing
`assets/pdfs/resume_base.pdf` (needs `brew install poppler webp`):

```bash
rm -f assets/images/resume/page-*.webp
pdftoppm -png -scale-to-x 1800 -scale-to-y -1 assets/pdfs/resume_base.pdf /tmp/page
for f in /tmp/page-*.png; do cwebp -lossless "$f" -o "assets/images/resume/$(basename "$f" .png).webp"; rm "$f"; done
```
