.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1641 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1641 demo
grafico:
	./bin/ara1641 grafico assets/grafico.svg
serve:
	./bin/ara1641 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1641 grafico /tmp/ara1641-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1641-grafico-check.svg
	./bin/ara1641 demo > /dev/null
	./bin/ara1641 check exemplo/exemplo.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
