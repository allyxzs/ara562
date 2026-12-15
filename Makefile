.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara562 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara562 demo

grafico:
	./bin/ara562 grafico > assets/grafico.svg

serve:
	./bin/ara562 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara562 grafico > /tmp/ara562-grafico-check.svg
	diff assets/grafico.svg /tmp/ara562-grafico-check.svg
	./bin/ara562 demo > /dev/null
	./bin/ara562 analisar exemplo/comunidade.json > /dev/null

clean:
	rm -rf node_modules dist
