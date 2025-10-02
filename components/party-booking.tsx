import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function PartyBooking() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Enquire Below to Book Your Party Package</h2>
          <p className="text-lg text-muted-foreground">
            Let's create an unforgettable messy play experience for your little one!
          </p>
        </div>

        <Card className="bg-white border-2 border-primary/20">
          <CardHeader>
            <CardTitle className="text-2xl text-primary text-center">Party Booking Form</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="parent-name">Parent/Guardian Name *</Label>
                  <Input id="parent-name" placeholder="Your full name" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input id="phone" type="tel" placeholder="Your phone number" required />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input id="email" type="email" placeholder="your.email@example.com" required />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="child-name">Birthday Child's Name</Label>
                  <Input id="child-name" placeholder="Child's name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="child-age">Child's Age</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select age" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 year old</SelectItem>
                      <SelectItem value="2">2 years old</SelectItem>
                      <SelectItem value="3">3 years old</SelectItem>
                      <SelectItem value="4">4 years old</SelectItem>
                      <SelectItem value="5">5 years old</SelectItem>
                      <SelectItem value="6">6 years old</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="party-date">Preferred Party Date</Label>
                  <Input id="party-date" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="guest-count">Number of Children</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select number" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-5">1-5 children</SelectItem>
                      <SelectItem value="6-10">6-10 children</SelectItem>
                      <SelectItem value="11-15">11-15 children</SelectItem>
                      <SelectItem value="16-20">16-20 children</SelectItem>
                      <SelectItem value="20+">20+ children</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="package">Preferred Package *</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a package" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="mud">THE MUD - $200</SelectItem>
                    <SelectItem value="slime">THE SLIME - $300</SelectItem>
                    <SelectItem value="little-mess">THE LITTLE MESS - $350</SelectItem>
                    <SelectItem value="big-mess">THE BIG MESS - $450</SelectItem>
                    <SelectItem value="custom">Custom Package</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Party Location/Address</Label>
                <Input id="location" placeholder="Where will the party be held?" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="theme">Party Theme (Optional)</Label>
                <Input id="theme" placeholder="Any specific theme or interests?" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="additional-info">Additional Information</Label>
                <Textarea
                  id="additional-info"
                  placeholder="Any special requests, dietary requirements, or other details we should know?"
                  rows={4}
                />
              </div>

              <div className="bg-primary/10 rounded-lg p-4">
                <h4 className="font-semibold text-primary mb-2">Booking Terms:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• $100 non-refundable deposit required to secure your date</li>
                  <li>• Remaining balance due on the day of the event</li>
                  <li>• 10% Sunday surcharge applies</li>
                  <li>• Travel fees may apply depending on location</li>
                </ul>
              </div>

              <Button type="submit" size="lg" className="w-full text-lg py-6">
                Send Enquiry & Book Party
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
