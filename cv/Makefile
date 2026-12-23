PDF_OUT = ../assets/cv/Eunsung_Lim_CV.pdf

all: $(PDF_OUT)

$(PDF_OUT): cv.tex publications.bib
	mkdir -p ../assets/cv
	pdflatex -interaction=nonstopmode cv.tex
	bibtex cv
	pdflatex -interaction=nonstopmode cv.tex
	pdflatex -interaction=nonstopmode cv.tex
	cp cv.pdf $(PDF_OUT)

clean:
	rm -f *.aux *.bbl *.blg *.log *.out *.pdf
