package com.lcms.view;

public class StatsResponse {

    private long totalCases;
    private long openCases;
    private long inProgressCases;
    private long closedCases;
    private long totalLawyers;
    private long totalClients;
    private long upcomingHearings;
    private int  resolvedRate;

    public StatsResponse(long totalCases, long openCases, long inProgressCases,
                         long closedCases, long totalLawyers, long totalClients,
                         long upcomingHearings, int resolvedRate) {
        this.totalCases       = totalCases;
        this.openCases        = openCases;
        this.inProgressCases  = inProgressCases;
        this.closedCases      = closedCases;
        this.totalLawyers     = totalLawyers;
        this.totalClients     = totalClients;
        this.upcomingHearings = upcomingHearings;
        this.resolvedRate     = resolvedRate;
    }

    public long getTotalCases()       { return totalCases; }
    public long getOpenCases()        { return openCases; }
    public long getInProgressCases()  { return inProgressCases; }
    public long getClosedCases()      { return closedCases; }
    public long getTotalLawyers()     { return totalLawyers; }
    public long getTotalClients()     { return totalClients; }
    public long getUpcomingHearings() { return upcomingHearings; }
    public int  getResolvedRate()     { return resolvedRate; }
}
