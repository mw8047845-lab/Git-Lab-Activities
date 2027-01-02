#pragma once
#include <string>
inline int planPrice(const std::string& plan) {
    if (plan == "basic") return 10;
    if (plan == "pro") return 25;
    return -1;
}
inline int trialDays() { return 14; }
