#include <iostream>
#include <vector>

using namespace std;

// funzione ricorsiva
int fibonacci(int n) {
    // casi base
    if (n == 0 || n == 1)
        return 1;

    // chiamata ricorsiva
    return fibonacci(n - 1) + fibonacci(n - 2);
}

int main() {

    vector<int> seq;

    int n;
    cout << "Quanti numeri della successione vuoi? ";
    cin >> n;

    for (int i = 0; i < n; i++) {
        seq.push_back(fibonacci(i));
    }

    cout << "Successione di Fibonacci:\n";

    for (int x : seq) {
        cout << x << " ";
    }

    return 0;
}