#include <cassert>
#include <iostream>
#include "subscription.h"
int main() {
    assert(planPrice("basic") == 10);
    assert(planPrice("pro") == 25);
    assert(planPrice("none") == -1);
    assert(trialDays() == 14);
    std::cout << "All tests passed\n";
}
